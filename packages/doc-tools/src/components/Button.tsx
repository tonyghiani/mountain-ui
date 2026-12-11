import mnt from 'react-mnt';

export const Button = mnt('button')`
  relative inline-block w-fit border-0 rounded-lg font-medium text-body py-2 px-4 cursor-pointer transition ease-in-out duration-150 disabled:text-gray-700 disabled:bg-gray-100 disabled:cursor-not-allowed
  text-blue-700 bg-blue-600/20 hover:bg-blue-600/30 from-blue-600 to-blue-400
  dark:text-blue-300 dark:disabled:text-gray-300 dark:disabled:bg-gray-800
`;

Button.displayName = 'Button';
