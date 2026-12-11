import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { form } from '../../config/forms/formInformeDocumento'
import api from '../../services/api'
import { Form } from '../Form/Form'
import { Subtitle } from '../Subtitle'
import { Title } from '../Title'
import { triggerSwal } from '../../functions/swal'
import { DEMO_TOKEN } from '../../mocks/demoData'

export const InformeDocumento = ({ setUser = null }) => {
  const [formData, setFormData] = useState({})
  const navigate = useNavigate()
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true'

  const handleDemoLogin = () => {
    localStorage.setItem('token', DEMO_TOKEN)
    window.location.href = '/meus-cupons/'
  }

  useEffect(() => {
    setFormData(form)
  }, [])

  async function handleSubmit(formData) {
    await api
      .get(`/login?numero_documento=${formData.numero_documento}`)
      .then((data) => {

        if (data.funcionario) {
          triggerSwal('Sua participação não é permitida!', 'Visando manter a integridade desta promoção, fica estabelecida a seguinte regra: Não é permitida a participação na promoção “Aniversário de Prêmios Super A Atacadista” de colaboradores da empresa.', '');
          navigate('/')
          return true
        }

        if (!data.cadastrado) {
          localStorage.setItem('documento', formData.numero_documento)
          navigate('/cadastrar/')
          return true
        }

        if (typeof setUser == 'function') {
          setUser({
            documento: formData.numero_documento,
          })
        }

        // triggerSwal('Usuário cadastrado, efetue o login.', '', 'error');
      })
      .catch((error) => console.error('Erro:', error))
  }

  return (
    <main className=' main-internas '>
      <Title titleImg={typeof setUser != 'function' ? "/images/titles/cadastrar.webp" : "/images/titles/entrar.webp"} alt={typeof setUser != 'function' ? 'Cadastrar' : 'Entrar'} text={typeof setUser != 'function' ? 'Cadastre-se' : 'Login'} />


      <div className=' items-center justify-center flex flex-col gap-4 w-full '>
        {Object.keys(formData).length > 0 && (
          <Form
            label={typeof setUser != 'function'
              ? 'Se você ainda não é cadastrado, informe seu CPF:'
              : 'Informe o CPF com que realizou os seus pedidos:'}
            data={formData}
            handleSubmit={handleSubmit}
            button={[
              {
                title:
                  typeof setUser != 'function' ? 'Cadastrar' : 'Avançar',
                fullWidth: true,
              },
            ]}
          />
        )}

        {isDemoMode && (
          <div className='flex flex-col items-center gap-2 rounded-xl border-2 border-dashed border-primary-500/50 bg-white/90 px-6 py-4 text-center shadow-sm max-w-md w-full'>
            <p className='text-xs font-bold uppercase tracking-wide text-secondary-700'>
              Acesso rápido para demonstração
            </p>
            <button
              type='button'
              onClick={handleDemoLogin}
              className='cursor-pointer w-full rounded-lg bg-primary-500 px-4 py-2.5 text-sm font-black uppercase text-white transition hover:bg-primary-600'
            >
              Entrar com conta Demo (1 clique)
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
