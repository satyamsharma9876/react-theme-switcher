import React from 'react'
import useTheme from '../Context/theme';

export default function ThemeBtn() {
    
    const {themeMode, lightTheme, darkTheme} = useTheme()
    const onChangeBtn =(e) =>{
        const darkModeStatus =e.currentTarget.checked   //Ye batata hai checkbox checked hai ya nahi, if checked then ret true o/w ret false
        if(darkModeStatus){
            darkTheme()
        }
        else{
            lightTheme()
        }
    }

    return ( //why label => Pure switch clickable ban jata hai,HTML me agar input label ke andar hai, to label par click karne se bhi input trigger hota hai. w/o label=> Sirf hidden checkbox clickable hota (jo dikhta hi nahi).
        <label className="relative inline-flex items-center cursor-pointer">
            <input
                type="checkbox"
                value=""
                className="sr-only peer"//peer → Tailwind me sibling styling ke liye. Agar peer(checkbox) checked hai,to sibling div or span ka style change karo
                onChange={onChangeBtn}
                checked={themeMode === "dark"}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            <span className="ml-3 text-sm font-medium text-gray-900 peer-checked:text-blue-600">Toggle Theme</span>
        </label>
    );
}



// Full Working Flow:

// User clicks switch
//       ↓
// Checkbox checked changes
//       ↓
// onChangeBtn runs
//       ↓
// darkTheme() / lightTheme()
//       ↓
// App state updates, then App re-renders
//       ↓
// themeMode changes
//       ↓
// useEffect updates html class
//       ↓
// <html class="dark"> & Theme changes

