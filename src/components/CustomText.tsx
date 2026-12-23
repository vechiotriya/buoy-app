import { Text, TextStyle } from 'react-native';
import React from 'react';
import { useTheme } from '../hooks/ThemeContextProvider';
import { normalize } from '../utils/scale';

interface CustomTextProps {
    style?: TextStyle;
    variant?: 'regular' | 'bold';
    color?: string;
    size?: number;
    children: string|undefined;
    id?: string;
}

const CustomText: React.FC<CustomTextProps> = ({
    style,
    id,
    variant = 'regular',
    color,
    size = normalize(16),
    children
}) => {
    const { themePalette } = useTheme();

    return (
        <Text
            testID={id}
            style={[
                {
                    fontFamily: variant === 'bold' ? 'poppins-bold' : 'poppins-regular',
                    fontSize: size,
                    color: color ?? themePalette.text,
                },
                style,
            ]}
        >
            {children}
        </Text>
    );
};

export default CustomText;
