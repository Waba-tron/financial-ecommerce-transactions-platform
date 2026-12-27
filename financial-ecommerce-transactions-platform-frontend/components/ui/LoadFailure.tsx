import { Alert, AlertTitle, Container } from "@mui/material";
import { validationMessages, type ApiFailure } from "@/lib/apiError";

export function LoadFailure({
  failure,
  title,
}: {
  failure: ApiFailure;
  title: string;
}) {
  const details = validationMessages(failure);

  return (
    <Container component="main" maxWidth="md" sx={{ py: 4 }}>
      <Alert severity="error">
        <AlertTitle>{title}</AlertTitle>
        {failure.error}
        {details.length > 0 && (
          <ul style={{ margin: "8px 0 0", paddingInlineStart: 20 }}>
            {details.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        )}
      </Alert>
    </Container>
  );
}
