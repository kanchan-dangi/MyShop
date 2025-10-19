


import useData from '../context/context';


function AddCart2() {

   const {isOpen, setIsOpen} = useData();

  return (



    <>

        <div className=''>

            <div>

                <h2 onClick={() => setIsOpen(true)} className={`p-2 px-2 bg-gray-100 rounded-md absolute top-9 right-10
${isOpen ? 'hidden': ''}`}>
                    🛒 Cart
                </h2>

                

            </div>

        </div>
      
    </>


  )


}


export default AddCart2