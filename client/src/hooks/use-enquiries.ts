import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type EnquiryInput, type EnquiryResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateEnquiry() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: EnquiryInput) => {
      // Runtime validation before network request (defensive)
      const validated = api.enquiries.create.input.parse(data);
      
      const res = await fetch(api.enquiries.create.path, {
        method: api.enquiries.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.enquiries.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to send enquiry");
      }

      return api.enquiries.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thank you for reaching out. We will get back to you shortly.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });
}
