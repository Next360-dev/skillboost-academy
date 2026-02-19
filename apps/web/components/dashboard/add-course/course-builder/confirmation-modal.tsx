import React from "react"

import { Button, Modal, ModalContent, ModalFooter, ModalHeader, ModalTitle, ModalDescription } from "@/components/ds";
// import { ... } from "@/components/ui/dialog" (removed)

type ConfirmationModalProps = {
  isOpen: boolean
  onClose: () => void
  text1: string
  text2: string
  btn1Text: string
  btn2Text: string
  btn1Handler: () => void
  btn2Handler: () => void
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  text1,
  text2,
  btn1Text,
  btn2Text,
  btn1Handler,
  btn2Handler,
}) => (
  <Modal open={isOpen} onOpenChange={onClose}>
    <ModalContent>
      <ModalHeader>
        <ModalTitle>{text1}</ModalTitle>
        <ModalDescription>{text2}</ModalDescription>
      </ModalHeader>
      <ModalFooter>
        <Button variant="destructive" onClick={btn1Handler}>
          {btn1Text}
        </Button>
        <Button variant="secondary" onClick={btn2Handler}>
          {btn2Text}
        </Button>
      </ModalFooter>
    </ModalContent>
  </Modal>
)

export default ConfirmationModal
