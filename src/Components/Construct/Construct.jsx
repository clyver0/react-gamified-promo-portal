import { FadeInOutText } from '../Construct/FadeText';
import { Timer } from '../Construct/Timer';
import { FaGithub } from 'react-icons/fa6';

export const Construct = ({ targetDay, targetMonth, targetYear }) => (
  <main
    id='construct'
    className='bg-black h-screen grid grid-cols-1  md:grid-cols-2 items-center justify-between overflow-hidden gap-8'
  >
    <div className='h-fit md:h-full relative w-full flex flex-col items-center justify-between overflow-hidden  gap-8'>
      <img
        className=' absolute left-0 top-[50%] -translate-y-[50%] w-full'
        src={'/images/construct/alert-bg.png'}
        alt='Aguarde uma nova campanha irá começar'
      />
      <div className='relative flex justify-center h-[6.5rem] md:h-fit mt-12'>
        <FadeInOutText
          texts={[
            'Aguarde...',
            'A próxima campanha já vai começar!',
          ]}
        />
      </div>

      <div className='flex gap-6 relative mb-6 '>
        <a
          href='https://github.com/clyver0/'
          target='_blank'
          rel='noreferrer'
          className='flex items-center gap-2 text-lg text-gray-50 hover:text-construct duration-300 ease-in-out'
        >
          <FaGithub className='text-2xl' />
          <span>Leonardo Florencio</span>
        </a>
      </div>
    </div>
    <div className='p-6 flex justify-center items-center'>
      <Timer
        targetDay={targetDay}
        targetMonth={targetMonth}
        targetYear={targetYear}
      />
    </div>
  </main>
);
