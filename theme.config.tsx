import React from 'react'
import { DocsThemeConfig } from 'nextra-theme-docs'

const config: DocsThemeConfig = {
  editLink: {
    text: '',
  },
  project: {
    link: 'https://codecanyon.net/user/thedevstation',
    icon: (
      <img
        src="https://pbs.twimg.com/profile_images/554354818/Icons_400x400.png"
        style={{ height: 50 }}
      />
    ),
  },
  logo: (
    <>
      <img src="https://socialai.thedevstation.com/demo/qGVah2pqyGbsUJNSfzOS.png" style={{ height: '28px', width: '50%' }} />
      <span style={{ marginLeft: '.4em', fontWeight: 800, fontSize: '20px' }}>CommentAI</span>
    </>
  ),
  useNextSeoProps() {
    return {
      titleTemplate: '%s – CommentAI'
    }
  },
  sidebar: {
    toggleButton: true,
  },
  navigation: {
    prev: true,
    next: true
  },
   feedback: {
    content: null,
    
  },
  footer: {
    text: (
      <span>
        Copyright {new Date().getFullYear()} ©{' '}
        <a href="https://codecanyon.net/user/thedevstation" target="_blank">
        TheDevStation
        </a>
        . All Rights Reserved.
      </span>
    ),
  },
}

export default config
