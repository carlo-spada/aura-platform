import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload, FileText, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface CVUploadStepProps {
  cvUrl: string | null;
  onCvUpload: (url: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export const CVUploadStep = ({ cvUrl, onCvUpload, onNext, onBack }: CVUploadStepProps) => {
  const [uploading, setUploading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a PDF or DOCX file",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const fileExt = file.name.split('.').pop();
      const filePath = `${user.id}/cv.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('cv-uploads')
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('cv-uploads')
        .getPublicUrl(filePath);

      setFileName(file.name);
      onCvUpload(publicUrl);

      toast({
        title: "CV uploaded successfully",
        description: "Your CV has been uploaded",
      });
    } catch (error: any) {
      toast({
        title: "Upload failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-[hsl(var(--text))] mb-2">
          Upload Your CV
        </h2>
        <p className="text-[hsl(var(--text))]/70">
          Help Aura understand your experience (PDF or DOCX)
        </p>
      </div>

      <label
        htmlFor="cv-upload"
        className={`
          block w-full p-12 border-2 border-dashed rounded-[10px]
          transition-all duration-200 cursor-pointer
          ${cvUrl 
            ? 'border-[hsl(var(--success))] bg-[hsl(var(--success))]/5' 
            : 'border-[hsl(var(--border))] hover:border-[hsl(var(--primary-0))] bg-[hsl(var(--surface))]/40'
          }
        `}
      >
        <input
          id="cv-upload"
          type="file"
          accept=".pdf,.docx"
          onChange={handleFileUpload}
          disabled={uploading}
          className="hidden"
        />
        
        <div className="text-center space-y-4">
          {cvUrl ? (
            <>
              <Check className="w-12 h-12 mx-auto text-[hsl(var(--success))]" />
              <div className="flex items-center justify-center gap-2">
                <FileText className="w-5 h-5 text-[hsl(var(--text))]/70" />
                <span className="text-[hsl(var(--text))]">{fileName}</span>
              </div>
              <p className="text-sm text-[hsl(var(--success))]">
                Click to replace
              </p>
            </>
          ) : (
            <>
              <Upload className="w-12 h-12 mx-auto text-[hsl(var(--text))]/40" />
              <p className="text-[hsl(var(--text))]">
                {uploading ? "Uploading..." : "Click to upload or drag and drop"}
              </p>
              <p className="text-sm text-[hsl(var(--text))]/60">
                PDF or DOCX (max 10MB)
              </p>
            </>
          )}
        </div>
      </label>

      <div className="flex gap-4">
        <Button
          onClick={onBack}
          variant="outline"
          className="flex-1 border-[hsl(var(--border))] bg-[hsl(var(--surface))]/40"
        >
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!cvUrl}
          className="flex-1 gradient-primary hover-lift"
        >
          Next
        </Button>
      </div>
    </div>
  );
};
