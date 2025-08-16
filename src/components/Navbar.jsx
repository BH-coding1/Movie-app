import {Link} from 'react-router'
const Navbar = () => {
    return ( 
        <div className='mt-3 mb-3 mx-5 flex flex-col md:flex-row justify-between items-center'>
            <h1 className="text-xl font-bold mb-2 md:mb-0">Movie App</h1>
            <div  className="flex space-x-4">
                <Link to='/favourites' className='mr-4'>Favourites</Link>
                <Link to='/'>Home</Link>
            </div>
        </div>
     );
}
 
export default Navbar;