import { Alert, Box, Button } from '@mui/material';
import { useTranslate } from 'react-admin';

type CopySourceErrorProps = {
  onRetry: () => void;
};

export const CopySourceError = ({ onRetry }: CopySourceErrorProps) => {
  const translate = useTranslate();

  return (
    <Box sx={{ p: 3 }}>
      <Alert
        severity="error"
        action={
          <Button color="inherit" size="small" onClick={onRetry}>
            {translate('events.copy.retry')}
          </Button>
        }
      >
        {translate('events.copy.loadError')}
      </Alert>
    </Box>
  );
};
