import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { PrivacyPolicyContent } from "./legal/privacy-policy";
import { TermsOfServiceContent } from "./legal/terms-of-service";
import { CodeOfConductContent } from "./legal/code-of-conduct";
import { X } from "lucide-react";
import { Button } from "./ui/button";

export type LegalDocumentType = "privacy" | "terms" | "conduct" | null;

interface LegalDocumentViewerProps {
  isOpen: boolean;
  onClose: () => void;
  documentType: LegalDocumentType;
}

export function LegalDocumentViewer({ isOpen, onClose, documentType }: LegalDocumentViewerProps) {
  const getDocumentTitle = () => {
    switch (documentType) {
      case "privacy":
        return "Privacy Policy";
      case "terms":
        return "Terms of Service";
      case "conduct":
        return "Code of Conduct";
      default:
        return "";
    }
  };

  const getDocumentDescription = () => {
    switch (documentType) {
      case "privacy":
        return "Learn how we collect, use, and protect your personal information.";
      case "terms":
        return "Read our terms and conditions for using NECS services and attending events.";
      case "conduct":
        return "Review our community standards and behavioral expectations for all participants.";
      default:
        return "";
    }
  };

  const getDocumentContent = () => {
    switch (documentType) {
      case "privacy":
        return <PrivacyPolicyContent />;
      case "terms":
        return <TermsOfServiceContent />;
      case "conduct":
        return <CodeOfConductContent />;
      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] bg-slate-900 border-slate-800 p-0 flex flex-col" hideDefaultClose>
        <DialogHeader className="p-6 pb-4 border-b border-slate-800 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex-1 pr-8">
              <DialogTitle className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                {getDocumentTitle()}
              </DialogTitle>
              <DialogDescription className="text-slate-400 mt-1">
                {getDocumentDescription()}
              </DialogDescription>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hover:bg-slate-800 hover:text-cyan-400 flex-shrink-0"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </DialogHeader>
        <ScrollArea className="flex-1 overflow-auto">
          <div className="p-6">
            {getDocumentContent()}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

// Hook for managing legal document state
export function useLegalDocument() {
  const [documentType, setDocumentType] = useState<LegalDocumentType>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openDocument = (type: LegalDocumentType) => {
    setDocumentType(type);
    setIsOpen(true);
  };

  const closeDocument = () => {
    setIsOpen(false);
    // Delay resetting type until after dialog closes for smooth transition
    setTimeout(() => setDocumentType(null), 300);
  };

  return {
    documentType,
    isOpen,
    openDocument,
    closeDocument,
  };
}