import { debounce } from '../src/function'

beforeEach(() => {
  jest.useFakeTimers()
})

afterEach(() => {
  jest.clearAllTimers()
  jest.useRealTimers()
})

test('should trigger callback after timeout', () => {
  const func = jest.fn()
  const debouncedFunc = debounce(func, 1000)

  debouncedFunc()
  jest.advanceTimersByTime(500)
  expect(func).toHaveBeenCalledTimes(0)

  jest.advanceTimersByTime(500)
  expect(func).toHaveBeenCalledTimes(1)
})

test('only trigger the last', () => {
  const func = jest.fn()
  const debouncedFunc = debounce(func, 1000)

  debouncedFunc('a')
  debouncedFunc('b')
  debouncedFunc('c')

  jest.advanceTimersByTime(1000)
  expect(func).toHaveBeenCalledWith('c')

})

test('create a new func if the time does not end', () => {
  const func = jest.fn()
  const debouncedFunc = debounce(func, 1000)

  debouncedFunc()
  jest.advanceTimersByTime(500)

  debouncedFunc()
  jest.advanceTimersByTime(500)
  expect(func).toHaveBeenCalledTimes(0)

  jest.advanceTimersByTime(1000)
  expect(func).toHaveBeenCalledTimes(1)
})