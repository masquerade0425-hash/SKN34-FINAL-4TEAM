import { useEffect, useId, useState, type ComponentProps } from 'react'

type Props = Omit<ComponentProps<'input'>, 'id' | 'type' | 'className'> & { label: string }

export function PasswordField({ label, disabled, readOnly, ...input }: Props) {
  const id = useId()
  const [visible, setVisible] = useState(false)
  const locked = !!(disabled || readOnly)
  useEffect(() => { if (locked) setVisible(false) }, [locked])

  const showing = visible && !locked
  const action = showing ? '숨기기' : '보기'
  return <div className="field">
    <label htmlFor={id}>{label}</label>
    <div className="password-control">
      <input {...input} id={id} className="inp" type={showing ? 'text' : 'password'} disabled={disabled} readOnly={readOnly} />
      <button type="button" className="btn password-toggle" aria-label={`${label} ${action}`} aria-controls={id} disabled={locked} onClick={() => setVisible(!visible)}>{action}</button>
    </div>
  </div>
}
