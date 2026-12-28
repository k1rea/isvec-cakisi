import Message from '@/components/Message';

type ErrorMessageProps = {
  message: string;
  onRetry: () => void;
};

// Veri çekilemezse üç ekran da bunu gösteriyor
export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <Message
      icon="⚠️"
      title="Bir sorun oldu"
      text={message}
      buttonTitle="Tekrar Dene"
      onPress={onRetry}
    />
  );
}
