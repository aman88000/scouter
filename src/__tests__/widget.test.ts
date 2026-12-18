import { expect, test, vi } from 'vitest'
import '../widget' // registers <fighter-card>
import { fakeFetch, makeFighter } from './helpers'

test('8. clicking <fighter-card> sends fighter-select with the fighter', async () => {
  fakeFetch(makeFighter(1, 'Goku'))
  const listener = vi.fn()
  document.addEventListener('fighter-select', listener)

  const card = document.createElement('fighter-card')
  card.setAttribute('fighter-id', '1')
  document.body.append(card)

  const button = await vi.waitFor(() => {
    const found = card.shadowRoot?.querySelector('button')
    if (!found) throw new Error('not ready')
    return found
  })
  button.click()

  expect(listener).toHaveBeenCalledOnce()
  expect(listener.mock.calls[0]?.[0].detail).toMatchObject({ id: 1, name: 'Goku' })
})
