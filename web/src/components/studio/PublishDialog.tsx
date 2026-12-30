/** PublishDialog: sends the current version for review (CON-006). */

import Banner from "@/components/ui/Banner";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import type { Project } from "@/models";

export interface PublishDialogProps {
  project: Project;
  version: number;
  publishing: boolean;
  error: string | null;
  onPublish: () => void;
  onClose: () => void;
}

export default function PublishDialog({
  project,
  version,
  publishing,
  error,
  onPublish,
  onClose,
}: PublishDialogProps) {
  return (
    <Modal
      open
      onOpenChange={(open) => !open && !publishing && onClose()}
      title={`Publish ${project.title}?`}
      description={`The demo only shows this step: nothing gets a public link yet. Later, version ${version} will be reviewed against the content rules, and once it passes, anyone will be able to play and remix the game in the Arcade. The prompt that made it will be shown on its page.`}
      size="sm"
      footer={
        <>
          <Button kind="ghost" onClick={onClose} disabled={publishing}>
            Cancel
          </Button>
          <Button onClick={onPublish} loading={publishing}>
            Send for review
          </Button>
        </>
      }
    >
      {error ? <Banner kind="danger">{error}</Banner> : null}
    </Modal>
  );
}
