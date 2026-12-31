import { Certificates } from '@/components/certificates'
import { Contact } from '@/components/contact'
import { Doors } from '@/components/doors'
import { Hero } from '@/components/hero'
import { Story } from '@/components/story'

export default function Page() {
  return (
    <>
      <Hero />
      <Doors />
      <Story />
      <Certificates />
      <Contact />
    </>
  )
}
