import { FC } from 'react'
import { Text } from 'react-native'
import AntDesign, { AntDesignIconName } from '@react-native-vector-icons/ant-design';
import Feather, { FeatherIconName } from '@react-native-vector-icons/feather';
import Ionicons, { IoniconsIconName } from '@react-native-vector-icons/ionicons';
import Lucide, { LucideIconName } from '@react-native-vector-icons/lucide';


/** 1) Discriminated union: each family fixes the `name` type */
type IconProps =
    { family: "AntDesign"; name: AntDesignIconName; size: number; color?: string }
    | { family: "Feather"; name: FeatherIconName; size: number; color?: string }
    | { family: "Ionicons"; name: IoniconsIconName; size: number; color?: string }
    | { family: "Lucide"; name: LucideIconName; size: number; color?: string };

/** 2) Map family string to component constructor (typed for clarity) */
const ICON_MAP = {
    AntDesign,
    Feather,
    Ionicons,
    Lucide,
} as const;


const Icon: FC<IconProps> = (props) => {

    const { family, name, size, color } = props;

    const Component = ICON_MAP[family] as React.ComponentType<any>;

    if (!Component) return <Text>No Icon</Text>;

    return <Component name={name} size={size} color={color} />;
}

export default Icon
