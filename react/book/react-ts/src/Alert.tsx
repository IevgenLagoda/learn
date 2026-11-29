type AlertProps = {
  icon?: string;
  message: string;
  children?: React.ReactNode;
};

export function Alert({ icon = "ℹ️", message = 'Info', children }: AlertProps) {
  return (
    <div className="alert">
      <p>
        {icon} {message}
      </p>
      <div>{children}</div>
    </div>
  );
}
