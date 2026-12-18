import { mount, RouterLinkStub } from '@vue/test-utils'
import { expect, test } from 'vitest'
import AddToSquadForm from '../components/AddToSquadForm.vue'
import { makeFighter } from './helpers'

test('7. the form shows and clears errors while you type', async () => {
  const form = mount(AddToSquadForm, {
    props: { fighter: makeFighter(1) },
    global: { stubs: { RouterLink: RouterLinkStub } },
  })
  const nicknameError = () => form.get('#nickname-error').text()

  await form.get('#nickname').setValue('K')
  expect(nicknameError()).toContain('2 to 20')
  expect(form.get('#power-error').text()).toBe('') // not typed in yet

  await form.get('#nickname').setValue('Kaka')
  expect(nicknameError()).toBe('')
})
