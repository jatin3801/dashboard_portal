import { useState } from "react";

export const useDisclosure = (initially = false) => {
  const [isOpen, setIsOpen] = useState(initially);

  const open = () => {
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
  };

  return { isOpen, open, close };
};
