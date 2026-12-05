import React from 'react'
import { Modal, Box, Typography, Button, Stack } from '@mui/material'
import SendIcon from '@mui/icons-material/Send'

// Asks before posting a video to the webhooks again. postedAt is the ISO time it
// was last posted. onClose(true) posts it again; onClose(false) cancels.
const RepostWebhookModal = ({ open, onClose, postedAt, loading }) => {
  const when = postedAt ? new Date(postedAt).toLocaleString() : null

  return (
    <Modal open={open} onClose={() => !loading && onClose(false)}>
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 420,
          maxWidth: 'calc(100vw - 32px)',
          maxHeight: 'calc(100svh - 32px)',
          overflowY: 'auto',
          bgcolor: '#041223',
          border: '1px solid #FFFFFF1A',
          borderRadius: '12px',
          boxShadow: '0 16px 48px #00000099',
          p: 4,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 800, color: 'white', mb: 1.5 }}>
          Already posted
        </Typography>
        <Typography sx={{ fontSize: 14, color: '#FFFFFFB3', lineHeight: 1.6, mb: 3.5 }}>
          {when ? `This video was posted to your webhooks on ${when}.` : 'This video has already been posted to your webhooks.'}{' '}
          Post it again?
        </Typography>
        <Stack direction="row" spacing={1.5}>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => onClose(false)}
            disabled={loading}
            sx={{
              color: 'white',
              borderColor: 'white',
              '&:hover': { borderColor: 'white', bgcolor: '#FFFFFF12' },
            }}
          >
            Cancel
          </Button>
          <Button
            fullWidth
            variant="contained"
            startIcon={<SendIcon />}
            onClick={() => onClose(true)}
            disabled={loading}
          >
            {loading ? 'Posting…' : 'Post again'}
          </Button>
        </Stack>
      </Box>
    </Modal>
  )
}

export default RepostWebhookModal
