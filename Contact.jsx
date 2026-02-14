import React from 'react';
import { 
  Form, 
  Input, 
  Button, 
  Card, 
  Typography, 
  message,
  Divider 
} from 'antd';
import { 
  MailOutlined, 
  PhoneOutlined, 
  EnvironmentOutlined,
  WhatsAppOutlined,
  FacebookOutlined,
  InstagramOutlined,
  TwitterOutlined
} from '@ant-design/icons';

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

const Contact = () => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log('Form values:', values);
    // Handle form submission - integrate with email service
    message.success('Thank you for your message. We will get back to you soon!');
    form.resetFields();
  };

  const contactInfo = [
    {
      icon: <MailOutlined className="text-2xl" />,
      title: 'Email',
      value: 'info@xxxclubgoa.com'
    },
    {
      icon: <PhoneOutlined className="text-2xl" />,
      title: 'Phone',
      value: '+91 XXXXXXXXXX'
    },
    {
      icon: <WhatsAppOutlined className="text-2xl" />,
      title: 'WhatsApp',
      value: '+91 XXXXXXXXXX'
    },
    {
      icon: <EnvironmentOutlined className="text-2xl" />,
      title: 'Address',
      value: 'XXX Club, Panjim, Goa, India'
    }
  ];

  const socialLinks = [
    {
      icon: <FacebookOutlined className="text-2xl" />,
      name: 'Facebook',
      url: '#'
    },
    {
      icon: <InstagramOutlined className="text-2xl" />,
      name: 'Instagram',
      url: '#'
    },
    {
      icon: <TwitterOutlined className="text-2xl" />,
      name: 'Twitter',
      url: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 ">
     
      <div className="container mx-auto px-4">
      <Title
  level={1}
  className="text-center mb-12 "
  style={{
    backgroundColor: '#eab308',
    color: '#ffffff',
    paddingTop: '7rem',
     paddingBottom: '5rem',
    borderRadius: '0.25rem'
  }}
>
  Contact Us
</Title>


       

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="space-y-6">
              <Card className="h-full">
                <Title level={3} className="mb-8">
                  Get in Touch
                </Title>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        {info.icon}
                      </div>
                      <div>
                        <div className="font-medium">{info.title}</div>
                        <div className="text-gray-600">{info.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              

                <Divider />

                <div>
                  <Title level={4} className="mb-4">
                    Follow Us
                  </Title>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <Card>
              <Title level={3} className="mb-8">
                Send us a Message
              </Title>
              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
              >
                <Form.Item
                  name="name"
                  label="Your Name"
                  rules={[{ required: true, message: 'Please enter your name' }]}
                >
                  <Input size="large" placeholder="Enter your name" />
                </Form.Item>

                <Form.Item
                  name="email"
                  label="Email"
                  rules={[
                    { required: true, message: 'Please enter your email' },
                    { type: 'email', message: 'Please enter a valid email' }
                  ]}
                >
                  <Input size="large" placeholder="Enter your email" />
                </Form.Item>

                <Form.Item
                  name="phone"
                  label="Phone Number"
                  rules={[
                    { required: true, message: 'Please enter your phone number' },
                    { pattern: /^[0-9]{10}$/, message: 'Please enter a valid 10-digit phone number' }
                  ]}
                >
                  <Input size="large" placeholder="Enter your phone number" />
                </Form.Item>

                <Form.Item
                  name="message"
                  label="Message"
                  rules={[{ required: true, message: 'Please enter your message' }]}
                >
                  <TextArea 
                    rows={4} 
                    placeholder="Enter your message"
                  />
                </Form.Item>

                <Form.Item>
                  <Button type="primary" htmlType="submit" size="large" block>
                    Send Message
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;