import React from 'react'


// import CCo from '../../../components/Card';
import Button from '../../../components/Button' 

import {Button as ShadCNButton} from '../../../components/ui/button';

function Card() {
  return (
    <div>  
      {/* <CCo component="This is a card" /> */}
      <Button />
      <ShadCNButton>OK</ShadCNButton>                         
      <ShadCNButton variant='outline'>Cancel</ShadCNButton> 
    </div>
  )
}

export default Card