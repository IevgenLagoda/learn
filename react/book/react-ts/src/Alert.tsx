import { useEffect, useState } from "react";

type AlertProps = {
  icon?: string;
  message: string;
  children?: React.ReactNode;
  closable?: boolean;
  onClose?: () => void;
};

export function Alert({
  icon = "ℹ️",
  message = "Info",
  children,
  closable = true,
  onClose,
}: AlertProps) {
  const [visible, setVisible] = useState(true);
  
  const handleClose = () => {
    setVisible(false);
    if (onClose) {
      onClose();
    }
  };

  useEffect(() => {
    console.log('Alert component mounted with message:', message);
  }, [message]);

  if (!visible) return null;

  return (
    <div className="alert">
      <p>
        {icon} {message}
        {closable && (
          <button aria-lable="Close" onClick={handleClose} className="close-button">
            <span>X</span>
          </button>
        )}
      </p>
      <div>{children}</div>
    </div>
  );
}
