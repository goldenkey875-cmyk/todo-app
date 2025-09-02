import {createContext} from 'react';

export const BioContext=createContext();
const BioProvider = ({children}) => {
    const myName="zoha";
    const myAge=18;
    const gender="female";
  return (
    <div>
        <BioContext.Provider value={{myName,myAge,gender}}>
{children}
        </BioContext.Provider>
        
    </div>
  )
}

export default BioProvider