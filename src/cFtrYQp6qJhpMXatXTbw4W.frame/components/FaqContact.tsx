import { Faq } from './Faq'
import { ContactCard } from './ContactCard'

export function FaqContact({
  phone,
  email,
  prefillType,
  prefillNote,
}: {
  phone: string
  email: string
  prefillType?: string
  prefillNote?: string
}) {
  return (
    <>
      <Faq phone={phone} />
      <ContactCard phone={phone} email={email} prefillType={prefillType} prefillNote={prefillNote} />
    </>
  )
}
