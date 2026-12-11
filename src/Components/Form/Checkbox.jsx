import React, { useState } from 'react'
import { validate } from '../../functions/form/validation'
import { ModalPDF } from '../ModalPDF'

export const Checkbox = ({
  name,
  disabled = false,
  onChange,
  checked,
  label,
}) => {
  const [state, setState] = useState({
    valid: null,
    message: null,
  })
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true'
  const regulamentoUrl = isDemoMode
    ? '/arquivos/regulamento-vale-brinde.pdf'
    : `https://${window.location.hostname}/public/arquivos/regulamento-vale-brinde.pdf`
  const politicaUrl = isDemoMode
    ? '/arquivos/politica-privacidade.pdf'
    : `https://${window.location.hostname}/public/arquivos/politica-privacidade.pdf`

  const handleBlur = async (e) => {
    const res = await validate(name, e.target.checked)
    if (res !== true) {
      setState({
        valid: false,
        message: res,
      })

      return
    }

    setState({
      valid: null,
      message: null,
    })
  }

  return (
    <>
      <div className='flex items-center gap-2 '>
        <input

          id={name}
          name={name}
          type='checkbox'
          onChange={(e) => {
            onChange(e)
            handleBlur(e)
          }}
          disabled={disabled}
          checked={checked}
          className='text-secondary-700'
        ></input>
        <div className={
          `  ` +
          (!state.valid && 'border-error')
        }>

        </div>

        <label
          className=' form-checkbox-label'
          htmlFor={name}
        >
          {label}
          {name == 'regulamento' && (
            <ModalPDF
              title='regulamento'
              text='Regulamento da Promoção'
              PdfTitles={['vale brinde']}
              files={[regulamentoUrl]}
              button={false}
            />
          )}
          {name == 'politica' && (
            <ModalPDF
              title='política de privacidade'
              PdfTitles={['política de privacidade']}
              files={[politicaUrl]}
              text='termos da LGPD'
              button={false}
            />
          )}
        </label>
      </div>
      {!state.valid && (
        <p
          id={`error-${name}`}
          className='text-error leading-4 text-xs font-bold text-left animate-fade-right'
        >
          {' '}
          {state.message}
        </p>
      )}
    </>
  )
}
