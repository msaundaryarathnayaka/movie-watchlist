import Button from './Button';

interface ErrorMessageProps {
  message: string;
  title?: string;
  onRetry?: () => void;
}

function ErrorMessage({ message, title = 'Something went wrong', onRetry }: ErrorMessageProps) {
  return (
    <div className="alert alert-error" role="alert">
      <p>
        <strong>{title}.</strong> {message}
      </p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}

export default ErrorMessage;