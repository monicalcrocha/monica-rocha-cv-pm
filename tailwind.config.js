/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        text: '#172B4D', subtle: '#44546F', subtlest: '#626F86', disabled: '#8590A2',
        border: '#DCDFE4', borderBold: '#B7B9BE',
        neutral: '#F7F8F9', neutralHover: '#F1F2F4', neutralPressed: '#E9EBEE',
        brand: '#0C66E4', brandHover: '#0055CC', selected: '#E9F2FF', selectedText: '#0C66E4',
        todoBg: '#DCDFE4', todoText: '#44546F',
        progBg: '#CCE0FF', progText: '#0055CC',
        doneBg: '#BAF3DB', doneText: '#216E4E',
        epic: '#6E5DC6', epicSoft: '#DFD8FD', story: '#22A06B', task: '#1D7AFC', milestone: '#E56910',
        danger: '#C9372C',
      },
      boxShadow: {
        overlay: '0 8px 12px #091E4226, 0 0 1px #091E424F',
        raised: '0 1px 1px #091E4240, 0 0 1px #091E424F',
      },
    },
  },
  plugins: [],
};
