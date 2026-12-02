import { describe, expect, it } from 'vitest'
import { checkLoginField, checkSignup, checkSignupField } from '../entities/account'

describe('인증 입력 검사', () => {
  it('로그인은 이메일 형식과 비밀번호 입력 여부만 확인한다', () => {
    expect(checkLoginField('email', '잘못된 주소')).toContain('이메일 형식')
    expect(checkLoginField('email', ' reader@example.test ')).toBeNull()
    expect(checkLoginField('password', '')).toContain('비밀번호')
    expect(checkLoginField('password', 'old')).toBeNull()
  })

  it('다른 칸의 값과 상관없이 떠난 가입 입력을 검사하고 제출 순서를 유지한다', () => {
    const fields = { email: '', nick: '', p1: '비밀글🙂'.repeat(8), p2: 'different' }
    expect(checkSignupField('p1', fields)).toContain('비밀번호가 너무 길어요')
    expect(checkSignupField('p2', fields)).toBe('비밀번호가 서로 달라요')
    expect(checkSignup(fields)?.field).toBe('email')
    expect(checkSignup({ email: 'reader@example.test', nick: '독자', p1: 'password', p2: 'password' })).toBeNull()
  })
})
