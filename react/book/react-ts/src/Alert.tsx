import { useState } from "react";

type AlertProps = {
  icon?: string;
  message: string;
  children?: React.ReactNode;
  closable?: boolean;
};

export function Alert({
  icon = "ℹ️",
  message = "Info",
  children,
  closable = true,
}: AlertProps) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="alert">
      <p>
        {icon} {message}
        {closable && (
          <button onClick={() => setVisible(false)} className="close-button">
            <span>X</span>
          </button>
        )}
      </p>
      <div>{children}</div>
    </div>
  );
}
