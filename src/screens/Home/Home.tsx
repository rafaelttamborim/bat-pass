import React from "react";
import {Text, View} from "react-native"
import { StatusBar } from 'expo-status-bar';
import styles from './Style'
import { BatLogo } from "../../components/BatLogo/BatLogo";
import { BatTextInput } from "../../components/BatTextInout/BatText";
import { BatButton } from "../../components/BatButton/BatButton";



export default function Home(){
    return(
        <View style={styles.appContainer}>
            <View style={styles.logoConteiner}>
                <BatLogo/>
            </View>
            <View style={styles.inputConteiner}>
              
                <BatButton />
            </View>      
       
        
              <StatusBar style="light" />

        </View>
    )
}

