import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

// All application routes require auth
router.use(requireAuth);

// GET /api/applications - list applications (user: own only; admin: all)
router.get('/', async (req, res) => {
  try {
    const isAdmin = req.user.role === 'admin';
    const applications = await prisma.application.findMany({
      where: isAdmin ? {} : { userId: req.user.id },
      orderBy: { updatedAt: 'desc' },
      include: {
        user: {
          select: { id: true, email: true, firstName: true, lastName: true },
        },
      },
    });
    res.json(applications);
  } catch (err) {
    console.error('List applications error:', err);
    res.status(500).json({ error: 'Failed to list applications' });
  }
});

// POST /api/applications - create or update draft
router.post('/', async (req, res) => {
  try {
    const { id, teamId, companyName, status, formData } = req.body;
    const payload = {
      userId: req.user.id,
      teamId: teamId || null,
      companyName: companyName || null,
      status: status || 'draft',
      formData: formData || {},
    };

    if (id) {
      const existing = await prisma.application.findFirst({
        where: { id, userId: req.user.id },
      });
      if (!existing) {
        return res.status(404).json({ error: 'Application not found' });
      }
      const updated = await prisma.application.update({
        where: { id },
        data: payload,
      });
      return res.json(updated);
    }

    const created = await prisma.application.create({
      data: payload,
    });
    res.status(201).json(created);
  } catch (err) {
    console.error('Create/update application error:', err);
    res.status(500).json({ error: 'Failed to save application' });
  }
});

// PATCH /api/applications/:id - update application (user: own + draft/submitted; admin: any + status)
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, formData, companyName, teamId } = req.body;

    const existing = await prisma.application.findUnique({
      where: { id },
    });
    if (!existing) {
      return res.status(404).json({ error: 'Application not found' });
    }

    const isAdmin = req.user.role === 'admin';
    const isOwner = existing.userId === req.user.id;

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: 'Not allowed to update this application' });
    }

    const data = {};
    if (isAdmin && status != null) data.status = status;
    if (isOwner && formData != null) data.formData = formData;
    if (isOwner && companyName != null) data.companyName = companyName;
    if (isOwner && teamId != null) data.teamId = teamId;
    if (isOwner && status != null && ['draft', 'submitted'].includes(status)) data.status = status;

    const updated = await prisma.application.update({
      where: { id },
      data,
    });
    res.json(updated);
  } catch (err) {
    console.error('Update application error:', err);
    res.status(500).json({ error: 'Failed to update application' });
  }
});

// GET /api/applications/:id - get one (user: own; admin: any)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const app = await prisma.application.findUnique({
      where: { id },
      include: {
        user: {
          select: { id: true, email: true, firstName: true, lastName: true },
        },
      },
    });
    if (!app) return res.status(404).json({ error: 'Application not found' });
    if (app.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not allowed to view this application' });
    }
    res.json(app);
  } catch (err) {
    console.error('Get application error:', err);
    res.status(500).json({ error: 'Failed to get application' });
  }
});

export default router;
