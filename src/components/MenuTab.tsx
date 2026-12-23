import { StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { useTheme } from '@/src/hooks/ThemeContextProvider'
import CustomText from '@/src/components/CustomText'
import { CustomIcon } from '@/src/components/CustomIcon'
import { useRouter } from 'expo-router'
import { AppTheme } from '@/src/constants/Colors'
import { scale } from '@/src/utils/scale'
import { DashboardTabTypes } from '../features/home/types/types'


export default ({ name, icon, type, path, onPress }:DashboardTabTypes) => {
    const { themePalette } = useTheme()
    const navigation=useRouter()
    const styles = useStyles(themePalette)
    return (
        <TouchableOpacity style={[styles.container, (name=="Receipt")&&{opacity:0.5}]} onPress={() =>{ 
            if(path) navigation.navigate(path)
            else onPress?.()
        }}>
            <CustomIcon
                name={icon}
                type={type}
                size={scale(21)}
                color={themePalette.text}
                iconStyle={{ marginBottom: scale(6) }}
            />
            <CustomText>{name}</CustomText>
        </TouchableOpacity>
    )
}

const useStyles = (theme: AppTheme) => StyleSheet.create({
    container: {
        height: scale(87),
        width: scale(98),
        backgroundColor: theme.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: scale(16),
    }
}
)

