/**
 * CENTRAL SOCIAL LINKS — replace the placeholder URLs with the real accounts.
 * Exactly six cards are rendered, in this order.
 */
export type SocialId = 'kick' | 'tiktok' | 'instagram' | 'whatsapp' | 'discord' | 'support'

export interface SocialLink {
  id: SocialId
  label: string
  url: string
}

export const kickChannel = 'raed_rs'

export const socials: SocialLink[] = [
  { id: 'kick', label: 'KICK', url: `https://kick.com/${kickChannel}` },
  { id: 'tiktok', label: 'TIKTOK', url: 'https://www.tiktok.com/@mo_ibra5hem?_r=1&_t=ZS-9BodD7fn3o2' },
  { id: 'instagram', label: 'INSTAGRAM', url: 'https://www.instagram.com/m_ibra5hem?lqvp=MW9lZHZjNjlwNWl3' },
  { id: 'whatsapp', label: 'WHATSAPP CHANNEL', url: 'https://whatsapp.com/channel/0029VbCNmFwDzgTJlvHt2U1Y' },
  { id: 'discord', label: 'DISCORD', url: 'https://discord.gg/raed' },
  { id: 'support', label: 'SUPPORT', url: 'https://ipn.eg/S/m_ibra5hem/instapay/4bvsXh' },
]
