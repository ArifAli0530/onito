
import React, { useState } from 'react';
import {
  FaHome,
  FaBox,
  FaShoppingCart,
  FaEnvelope
} from 'react-icons/fa';
import { MdGridView } from 'react-icons/md';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const Router = useRouter();

  const menuItems = [
    { icon: <FaHome />, label: 'Home', route: '/' },
    { icon: <FaBox />, label: 'Inventory', route: '../pages/InventoryPage/' },
    { icon: <FaShoppingCart />, label: 'Orders', route: '../pages/OrdersPage/' },
    { icon: <FaEnvelope/>, label: 'Contact', route: '../pages/ContactPage/' }
  ];
  const handleClick = (route) => {
    Router.push(route);
  }
  return (
    <div className="flex">
      <motion.div
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        animate={{ width: isOpen ? 200 : 80 }}
        transition={{ duration: 0.3, type: 'tween' }}
        style={{ backgroundColor: isOpen ? '#5CAFE8' : 'white', height: "578px" }}
        className="p-4 text-black shadow-lg flex flex-col overflow-hidden"
      >
        <nav onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)} className="flex flex-col space-y-3">
          <a
            href="../pages/Dashboard/"
            className="flex items-center gap-4 px-3 py-2 rounded-md hover:bg-white hover:text-blue-600 transition duration-200"
            onClick={() => setIsOpen(!isOpen)}>
            <span className="text-lg"><MdGridView /></span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className={`${isOpen ? 'block' : 'hidden'} text-sm font-medium whitespace-nowrap`}
            >
              Dashboard
            </motion.span>
          </a>

          {menuItems.map((item, index) => (
            <a
              key={index}

              className="flex items-center gap-4 px-3 py-2 rounded-md hover:bg-white hover:text-blue-600 transition duration-200"
              onClick={() => {
                handleClick(item.route);
              }}
            >
              <span className="text-lg">{item.icon}</span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.2 }}
                className={`${isOpen ? 'block' : 'hidden'} text-sm font-medium whitespace-nowrap`}
              >
                {item.label}
              </motion.span>
            </a>
          ))}
        </nav>
      </motion.div>
    </div>
  );
};

