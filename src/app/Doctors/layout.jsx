import AsideDocs from '@/components/AsideDocs/AsideDocs'
import React from 'react'

const layout = ({children}) => {
  return<>
  <section>
    <h1 className='text-xl mb-9 text-secondary'>Browse through the doctors specialist.</h1>
     <div className='flex items-start gap-9 '>
    <AsideDocs />
<section className='w-full p-2'>
    {children}
</section>
  </div>
  </section>
  </>
}

export default layout
