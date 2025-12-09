import { Layout } from 'antd';
import React from 'react';
const { Footer: AntFooter } = Layout;

const Footer: React.FC = () => {
    return (
        <AntFooter style={{ textAlign: 'center', padding: '10px 50px' , backgroundColor: '#f0f2f5' }}>
            ©2024 Created by Your Name
        </AntFooter>
    );
};

export default Footer;