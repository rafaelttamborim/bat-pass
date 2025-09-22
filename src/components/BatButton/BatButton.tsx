import React, { useState } from 'react';
import { Text, Pressable } from 'react-native';
import { BatTextInput} from '../BatTextInout/BatText'
import { styles } from './styles';
import generatePass from '../../services/passService';
import * as Clipboard from 'expo-clipboard'



export function BatButton() {
    const [pass, setPass] = useState('')

        
    function handleGenerate() {
        let generateToken = generatePass();
        setPass(generateToken);
    }

    function handleCopy(){
      Clipboard.setStringAsync(pass)
    }
    
  return (
    <>    
          <BatTextInput pass={pass} />
         <Pressable
         onPress={handleGenerate}
         style={styles.button} >
         <Text style={styles.text}>⚡ Generate ⚡</Text>
       </Pressable>

        <Pressable
        style={styles.button}
        onPress={handleCopy}>        
         <Text style={styles.text}>⚡ COPY ⚡</Text>
       </Pressable>
    </>
  );
}