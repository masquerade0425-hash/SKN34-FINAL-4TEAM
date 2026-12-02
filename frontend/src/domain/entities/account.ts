export const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

/** 목업 saveProfile: 문제가 있으면 안내 문구, 없으면 null */
export function checkProfile(nick: string, email: string) {
  if (nick.trim().length < 2) return '닉네임은 2자 이상이에요'
  if (!EMAIL.test(email.trim())) return '이메일 형식을 확인해 주세요'
  return null
}

export function checkPassword(password: string) {
  if (!password.trim()) return '공백만으로는 비밀번호를 만들 수 없어요.'
  if (password.length < 8) return '비밀번호는 8자 이상이에요'
  if (new TextEncoder().encode(password).length > 72) return '비밀번호가 너무 길어요. 글자 수를 줄여 주세요. 한글·이모지는 영문보다 더 많은 공간을 사용해요.'
  return null
}

export type LoginField = 'email' | 'password'

export function checkLoginField(field: LoginField, value: string) {
  if (field === 'email') return EMAIL.test(value.trim()) ? null : '이메일 형식을 확인해 주세요'
  return value ? null : '비밀번호를 입력해 주세요'
}

const signupFields = ['email', 'nick', 'p1', 'p2'] as const
export type SignupField = typeof signupFields[number]
type SignupFields = Record<SignupField, string>

export function checkSignupField(field: SignupField, input: SignupFields): string | null {
  switch (field) {
    case 'email': return checkLoginField('email', input.email)
    case 'nick': return input.nick.trim().length < 2 ? '닉네임은 2자 이상이에요' : null
    case 'p1': return checkPassword(input.p1)
    case 'p2': return !input.p2 ? '비밀번호를 다시 입력해 주세요' : input.p1 === input.p2 ? null : '비밀번호가 서로 달라요'
  }
}

/** 가입 입력의 첫 오류와 수정할 필드를 반환합니다. */
export function checkSignup(input: SignupFields) {
  for (const field of signupFields) {
    const message = checkSignupField(field, input)
    if (message) return { field, message }
  }
  return null
}
