"use client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useModalStore } from "@/store/modalStore";

export const DisclaimerModal = () => {
  const { showDisclaimer, closeDisclaimer } = useModalStore();

  const handleAccept = () => {
    closeDisclaimer();
  };

  return (
    <AlertDialog open={showDisclaimer}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-2xl">
            Important Disclaimer
          </AlertDialogTitle>
        </AlertDialogHeader>

        <div className="text-sm text-muted-foreground max-h-[60vh] overflow-y-auto pr-4 space-y-4 pt-4">
          <p>
            Saarthi Sangha is committed to promoting mental and emotional
            well-being through professional psychological support,
            psychotherapy, and educational resources. We help individuals
            connect with qualified mental health professionals for personalized
            care.
          </p>

          <p>
            All general content we share—such as posts, talks, and resources—is
            meant for awareness and learning. It is not intended as a
            replacement for clinical advice or emergency care.
          </p>

          <p className="font-semibold">⚠ Kindly Note:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>
              At this time, we&apos;re unable to offer online counseling for
              individuals under 18.
            </li>
            <li>
              We&apos;re not equipped to support suicidal crises. If you or someone
              you know is in distress, please reach out to a government
              helpline, consult a medical professional, or visit the nearest
              hospital for immediate support.
            </li>
            <li>
              Saarthi Sangha does not prescribe medication or carry out medical
              procedures.
            </li>
            <li>
              For urgent or specialized medical needs, we encourage you to
              consult appropriate healthcare providers.
            </li>
          </ul>
        </div>

        <AlertDialogFooter>
          <AlertDialogAction onClick={handleAccept} className="w-full">
            I Understand and Agree
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
