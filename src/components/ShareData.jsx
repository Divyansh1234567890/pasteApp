import React from 'react'
import { FacebookShareButton, TwitterShareButton, WhatsappShareButton } from 'react-share';

const ShareData = () => {

  // Get the Title of the current page dynamically
    // Get the URL of the current page dynamically
const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
const title = typeof document !== 'undefined' ? document.title : 'Check out this awesome content!';

  return (
          <div className='flex flex-row place-content-evenly gap-4'>
      <FacebookShareButton url={shareUrl} quote={title}>
        Share on Facebook
      </FacebookShareButton>
      <TwitterShareButton url={shareUrl} title={title}>
        Share on Twitter
      </TwitterShareButton>
      <WhatsappShareButton url={shareUrl} title={title}>
        Share on WhatsApp
      </WhatsappShareButton>
    </div>
  )
}

export default ShareData
