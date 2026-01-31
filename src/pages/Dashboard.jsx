import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Clock, Eye, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function Dashboard() {
  const [selectedApplication, setSelectedApplication] = useState(null);
  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: applications, isLoading } = useQuery({
    queryKey: ['applications', user?.email],
    queryFn: async () => {
      if (user?.role === 'admin') {
        return base44.entities.Application.list('-created_date');
      } else {
        return base44.entities.Application.filter(
          { created_by: user.email },
          '-created_date'
        );
      }
    },
    enabled: !!user,
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }) =>
      base44.entities.Application.update(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });

  const handleAccept = (id) => {
    updateStatusMutation.mutate({ id, status: 'accepted' });
  };

  const handleReject = (id) => {
    updateStatusMutation.mutate({ id, status: 'rejected' });
  };

  const getStatusBadge = (status) => {
    const config = {
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: Clock, label: 'Pending' },
      under_review: { color: 'bg-blue-100 text-blue-800', icon: Eye, label: 'Under Review' },
      accepted: { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Accepted' },
      rejected: { color: 'bg-red-100 text-red-800', icon: XCircle, label: 'Rejected' },
    };
    const { color, icon: Icon, label } = config[status] || config.pending;
    return (
      <Badge className={`${color} flex items-center gap-1`}>
        <Icon className="w-3 h-3" />
        {label}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FFFBFC] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#DC143C]" />
      </div>
    );
  }

  const isAdmin = user?.role === 'admin';

  return (
    <main className="min-h-screen bg-[#FFFBFC] pt-32 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-light text-[#1a0a0e] mb-2">
            {isAdmin ? 'Application Review' : 'My Applications'}
          </h1>
          <p className="text-[#1a0a0e]/60 font-light mb-8">
            {isAdmin
              ? 'Review and manage submitted applications'
              : 'Track the status of your applications'}
          </p>

          {applications?.length === 0 ? (
            <Card>
              <CardContent className="py-16 text-center">
                <p className="text-[#1a0a0e]/40 font-light">No applications found</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {applications?.map((app) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-xl text-[#1a0a0e]">
                            {app.companyName}
                          </CardTitle>
                          <CardDescription className="mt-2">
                            {app.companyDescription}
                          </CardDescription>
                          {isAdmin && (
                            <p className="text-sm text-[#1a0a0e]/50 mt-2">
                              Submitted by: {app.created_by}
                            </p>
                          )}
                          <p className="text-xs text-[#1a0a0e]/40 mt-1">
                            {new Date(app.created_date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                        </div>
                        <div className="ml-4">{getStatusBadge(app.status)}</div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          onClick={() => setSelectedApplication(app)}
                          className="text-[#DC143C] border-[#DC143C]/20 hover:bg-[#DC143C]/10"
                        >
                          View Details
                        </Button>
                        {isAdmin && app.status === 'pending' && (
                          <>
                            <Button
                              onClick={() => handleAccept(app.id)}
                              disabled={updateStatusMutation.isPending}
                              className="bg-green-600 hover:bg-green-700 text-white"
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Accept
                            </Button>
                            <Button
                              onClick={() => handleReject(app.id)}
                              disabled={updateStatusMutation.isPending}
                              variant="destructive"
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Reject
                            </Button>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Application Details Dialog */}
      <Dialog open={!!selectedApplication} onOpenChange={() => setSelectedApplication(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedApplication?.companyName}</DialogTitle>
            <DialogDescription>{selectedApplication?.companyDescription}</DialogDescription>
          </DialogHeader>
          {selectedApplication && (
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-[#1a0a0e] mb-2">Status</h3>
                {getStatusBadge(selectedApplication.status)}
              </div>

              {selectedApplication.technicalWork && (
                <div>
                  <h3 className="font-medium text-[#1a0a0e] mb-2">Technical Work</h3>
                  <p className="text-sm text-[#1a0a0e]/70">{selectedApplication.technicalWork}</p>
                </div>
              )}

              {selectedApplication.productDetails && (
                <div>
                  <h3 className="font-medium text-[#1a0a0e] mb-2">Product Details</h3>
                  <p className="text-sm text-[#1a0a0e]/70">{selectedApplication.productDetails}</p>
                </div>
              )}

              {selectedApplication.progressStage && (
                <div>
                  <h3 className="font-medium text-[#1a0a0e] mb-2">Progress Stage</h3>
                  <p className="text-sm text-[#1a0a0e]/70">{selectedApplication.progressStage}</p>
                </div>
              )}

              {selectedApplication.techStack && (
                <div>
                  <h3 className="font-medium text-[#1a0a0e] mb-2">Tech Stack</h3>
                  <p className="text-sm text-[#1a0a0e]/70">{selectedApplication.techStack}</p>
                </div>
              )}

              {selectedApplication.whyThisIdea && (
                <div>
                  <h3 className="font-medium text-[#1a0a0e] mb-2">Why This Idea</h3>
                  <p className="text-sm text-[#1a0a0e]/70">{selectedApplication.whyThisIdea}</p>
                </div>
              )}

              {selectedApplication.competitors && (
                <div>
                  <h3 className="font-medium text-[#1a0a0e] mb-2">Competitors</h3>
                  <p className="text-sm text-[#1a0a0e]/70">{selectedApplication.competitors}</p>
                </div>
              )}

              {selectedApplication.monetization && (
                <div>
                  <h3 className="font-medium text-[#1a0a0e] mb-2">Monetization</h3>
                  <p className="text-sm text-[#1a0a0e]/70">{selectedApplication.monetization}</p>
                </div>
              )}

              {selectedApplication.founderVideo && (
                <div>
                  <h3 className="font-medium text-[#1a0a0e] mb-2">Founder Video</h3>
                  <a
                    href={selectedApplication.founderVideo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#DC143C] hover:underline"
                  >
                    View Video
                  </a>
                </div>
              )}

              {selectedApplication.productLink && (
                <div>
                  <h3 className="font-medium text-[#1a0a0e] mb-2">Product Link</h3>
                  <a
                    href={selectedApplication.productLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#DC143C] hover:underline"
                  >
                    View Product
                  </a>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}