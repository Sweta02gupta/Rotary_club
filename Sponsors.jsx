import React, { useState } from 'react';
import { Card, Typography, Button, Modal, Form, Input, message } from 'antd';
import { CheckCircleOutlined, WhatsAppOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const sponsorshipTiers = [
  {
    id: 'bronze',
    name: 'Bronze Sponsor',
    amount: 5000,
    benefits: [
      'Logo on event website',
      'Social media mention',
      'Banner display at event'
    ]
  },
  {
    id: 'silver',
    name: 'Silver Sponsor',
    amount: 10000,
    benefits: [
      'Logo on event website',
      'Social media mention',
      'Banner display at event',
      'Logo on event t-shirts',
      '2 complimentary race entries'
    ]
  },
  {
    id: 'gold',
    name: 'Gold Sponsor',
    amount: 15000,
    benefits: [
      'Logo on event website',
      'Social media mention',
      'Banner display at event',
      'Logo on event t-shirts',
      '4 complimentary race entries',
      'Speaking opportunity at event'
    ]
  },
  {
    id: 'platinum',
    name: 'Platinum Sponsor',
    amount: 25000,
    benefits: [
      'Logo on event website',
      'Social media mention',
      'Banner display at event',
      'Logo on event t-shirts',
      '6 complimentary race entries',
      'Speaking opportunity at event',
      'VIP tent access',
      'Premium booth location'
    ]
  }
];

const SponsorsPage = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedTier, setSelectedTier] = useState(null);
  const [form] = Form.useForm();

  const handleSponsorshipSelect = (tier) => {
    setSelectedTier(tier);
    setIsModalVisible(true);
  };

  const handleCustomPackage = () => {
    // Integration with WhatsApp API
    window.open(`https://wa.me/XXXXXXXXXX?text=I'm interested in a custom sponsorship package for the RRR event.`);
  };

  const onFinish = (values) => {
    console.log('Form values:', values);
    // Handle form submission and payment integration
    message.success('Thank you for your interest! We will contact you shortly.');
    setIsModalVisible(false);
    form.resetFields();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Title level={1}>Become a Sponsor</Title>
            <Paragraph className="text-lg text-gray-600">
              Support our community and gain visibility for your brand through our sponsorship packages
            </Paragraph>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sponsorshipTiers.map((tier) => (
              <Card 
                key={tier.id}
                className="h-full hover:shadow-lg transition-shadow"
                actions={[
                  <Button 
                    type="primary" 
                    onClick={() => handleSponsorshipSelect(tier)}
                  >
                    Select Package
                  </Button>
                ]}
              >
                <Title level={3} className="text-center mb-4">
                  {tier.name}
                </Title>
                <Title level={2} className="text-center text-blue-600 mb-6">
                  ₹{tier.amount.toLocaleString()}
                </Title>
                <div className="space-y-3">
                  {tier.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircleOutlined className="text-green-500 mt-1 mr-2" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Title level={4} className="mb-4">
              Looking for a Custom Package?
            </Title>
            <Button 
              type="primary" 
              size="large" 
              icon={<WhatsAppOutlined />}
              onClick={handleCustomPackage}
            >
              Contact Us on WhatsApp
            </Button>
          </div>
        </div>
      </div>

      <Modal
        title={`${selectedTier?.name} Registration`}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
        >
          <Form.Item
            name="companyName"
            label="Company Name"
            rules={[{ required: true, message: 'Please enter your company name' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="contactPerson"
            label="Contact Person"
            rules={[{ required: true, message: 'Please enter contact person name' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Please enter your email' },
              { type: 'email', message: 'Please enter a valid email' }
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Phone Number"
            rules={[
              { required: true, message: 'Please enter your phone number' },
              { pattern: /^[0-9]{10}$/, message: 'Please enter a valid 10-digit phone number' }
            ]}
          >
            <Input />
          </Form.Item>

          <div className="flex justify-end space-x-4">
            <Button onClick={() => setIsModalVisible(false)}>
              Cancel
            </Button>
            <Button type="primary" htmlType="submit">
              Proceed to Payment
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default SponsorsPage;