// src/pages/Donation.jsx
import React, { useState } from 'react';
import Link from 'antd/es/typography/Link';
import { 
  Typography, 
  Card, 
  Button, 
  Form, 
  Input, 
  Radio, 
  InputNumber,
  Alert,
  Space,
  Divider
} from 'antd';
import { 
  HeartOutlined,
  CrownOutlined,
  SmileOutlined,
  StarOutlined
} from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const DonationPage = () => {
  const [form] = Form.useForm();
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState(false);

  const predefinedAmounts = [
    { amount: 1000, label: '₹1,000' },
    { amount: 2500, label: '₹2,500' },
    { amount: 5000, label: '₹5,000' },
    { amount: 10000, label: '₹10,000' }
  ];

  const impactCards = [
    {
      icon: <SmileOutlined className="text-3xl text-blue-500" />,
      title: 'Support Youth Programs',
      description: 'Help us provide training and equipment for underprivileged youth.'
    },
    {
      icon: <StarOutlined className="text-3xl text-blue-500" />,
      title: 'Community Events',
      description: 'Enable us to organize more free community fitness events.'
    },
    {
      icon: <CrownOutlined className="text-3xl text-blue-500" />,
      title: 'Facility Improvement',
      description: 'Contribute to upgrading our training facilities and equipment.'
    },
    {
      icon: <HeartOutlined className="text-3xl text-blue-500" />,
      title: 'Health Initiatives',
      description: 'Support our health awareness and education programs.'
    }
  ];

  const onFinish = (values) => {
    console.log('Form values:', values);
    // Handle donation payment integration
  };

  return (
    <div className="min-h-screen bg-gray-50 p-1">
      {/* Hero Section */}
      <section className="bg-secondary py-20 ">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <Title level={1} className="text-white mb-6">
              Support Our Cause
            </Title>
            <Paragraph className="text-lg text-gray-100">
              Your donation helps us promote fitness and well-being in our community
            </Paragraph>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Title level={2} className="text-center mb-12">
            Your Impact
          </Title>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactCards.map((card, index) => (
              <Card key={index} className="text-center h-full">
                <Space direction="vertical" size="large" className="w-full">
                  {card.icon}
                  <Title level={4}>{card.title}</Title>
                  <Paragraph>{card.description}</Paragraph>
                </Space>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Form Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <Title level={2} className="text-center mb-8">
                Make a Donation
              </Title>

              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                initialValues={{ donationType: 'oneTime' }}
              >
                <div className="space-y-8">
                  {/* Donation Type */}
                  <Form.Item name="donationType">
                    <Radio.Group buttonStyle="solid" className="w-full">
                      <div className="grid grid-cols-2 gap-4">
                        <Radio.Button value="oneTime" className="text-center h-12 flex items-center justify-center">
                          One-time Donation
                        </Radio.Button>
                        <Radio.Button value="monthly" className="text-center h-12 flex items-center justify-center">
                          Monthly Donation
                        </Radio.Button>
                      </div>
                    </Radio.Group>
                  </Form.Item>

                  {/* Amount Selection */}
                  <div className="space-y-4">
                    <Title level={5}>Select Amount</Title>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {predefinedAmounts.map((item) => (
                        <Button
                          key={item.amount}
                          type={selectedAmount === item.amount ? 'primary' : 'default'}
                          onClick={() => {
                            setSelectedAmount(item.amount);
                            setCustomAmount(false);
                            form.setFieldsValue({ amount: item.amount });
                          }}
                          className="h-12"
                          block
                        >
                          {item.label}
                        </Button>
                      ))}
                    </div>
                    
                    <Button
                      type={customAmount ? 'primary' : 'default'}
                      onClick={() => {
                        setCustomAmount(true);
                        setSelectedAmount(null);
                      }}
                      block
                      className="h-12"
                    >
                      Custom Amount
                    </Button>

                    {customAmount && (
                      <Form.Item
                        name="amount"
                        rules={[
                          { required: true, message: 'Please enter donation amount' },
                          { type: 'number', min: 100, message: 'Minimum donation amount is ₹100' }
                        ]}// src/pages/Donation.jsx (continued)
                        >
                          <InputNumber
                            prefix="₹"
                            className="w-full h-12"
                            placeholder="Enter amount"
                            min={100}
                          />
                        </Form.Item>
                      )}
                    </div>
  
                    <Divider />
  
                    {/* Donor Information */}
                    <div className="space-y-6">
                      <Title level={5}>Donor Information</Title>
                      
                      <Form.Item
                        name="name"
                        label="Full Name"
                        rules={[{ required: true, message: 'Please enter your name' }]}
                      >
                        <Input size="large" placeholder="Enter your full name" />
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
                        label="Message (Optional)"
                      >
                        <Input.TextArea 
                          rows={4}
                          placeholder="Leave a message with your donation"
                        />
                      </Form.Item>
                    </div>
  
                    <Alert
                      message="Secure Payment"
                      description="Your payment information is securely processed. You will receive a donation receipt via email."
                      type="info"
                      showIcon
                      className="mb-6"
                    />
  
                    <Form.Item>
                      <Button type="primary" htmlType="submit" size="large" block>
                        Proceed to Payment
                      </Button>
                    </Form.Item>
                  </div>
                </Form>
              </Card>
            </div>
          </div>
        </section>
  
        {/* Tax Benefits Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <Card className="bg-gray-50">
                <Title level={3} className="mb-6">Tax Benefits</Title>
                <Paragraph className="text-lg">
                  All donations to XXX Club Goa are eligible for tax benefits under Section 80G of the Income Tax Act. 
                  You will receive a donation receipt that can be used for tax deduction purposes.
                </Paragraph>
              </Card>
            </div>
          </div>
        </section>

         {/* Sponsors Section */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <Title level={2} className="text-center mb-12">
            Our Sponsors
          </Title>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Add sponsor logos/cards here */}
          </div>
          <div className="text-center mt-12">
            <Button type="primary" size="large">
              <Link to="/sponsors">Become a Sponsor</Link>
            </Button>
          </div>
        </div>
      </section>


         {/* Call to Action */}
      <section className="py-16 sm:py-20 bg-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <Title level={2} className="text-white mb-6">
            Ready to Join Us?
          </Title>
          <Paragraph className="text-lg mb-8">
            Be part of our growing community and make a difference.
          </Paragraph>
          <Button type="primary" size="large" ghost className="h-12 px-8">
            <Link to="/registration">Register Now</Link>
          </Button>
        </div>
      </section>
      </div>
    );
  };
  
  export default DonationPage;