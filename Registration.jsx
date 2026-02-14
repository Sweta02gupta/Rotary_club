import React, { useState } from 'react';
import { Form, Input, Select, Button, Steps, Card, Radio, Alert, Typography } from 'antd';
import { UserOutlined, CreditCardOutlined, CheckCircleOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;
const { Step } = Steps;
const { Option } = Select;

const RaceCategories = [
    { id: '2km', name: '2KM Fun Run', price: 500 },
    { id: '5km', name: '5KM Run', price: 800 },
    { id: '10km', name: '10KM Run', price: 1200 },
    { id: '21km', name: 'Half Marathon 21KM', price: 1500 }
];

const RegistrationPage = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [form] = Form.useForm();
    const [selectedRace, setSelectedRace] = useState(null);

    const next = () => {
        form.validateFields().then(() => {
            setCurrentStep(currentStep + 1);
        });
    };

    const prev = () => {
        setCurrentStep(currentStep - 1);
    };

    const onFinish = (values) => {
        console.log('Form values:', values);
        // Handle form submission and payment integration
    };

    const steps = [
        {
            title: 'Personal Details',
            icon: <UserOutlined />,
            content: (
                <div className="space-y-6">
                    <Form.Item
                        name="fullName"
                        label="Full Name"
                        rules={[{ required: true, message: 'Please enter your full name' }]}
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
                        name="age"
                        label="Age"
                        rules={[{ required: true, message: 'Please enter your age' }]}
                    >
                        <Input type="number" size="large" placeholder="Enter your age" />
                    </Form.Item>

                    <Form.Item
                        name="gender"
                        label="Gender"
                        rules={[{ required: true, message: 'Please select your gender' }]}
                    >
                        <Select size="large" placeholder="Select your gender">
                            <Option value="male">Male</Option>
                            <Option value="female">Female</Option>
                            <Option value="other">Other</Option>
                        </Select>
                    </Form.Item>
                </div>
            ),
        },
        {
            title: 'Race Selection',
            icon: <UserOutlined />,
            content: (
                <div className="space-y-6">
                    <Form.Item
                        name="raceCategory"
                        rules={[{ required: true, message: 'Please select a race category' }]}
                    >
                        <Radio.Group
                            onChange={(e) => setSelectedRace(RaceCategories.find(race => race.id === e.target.value))}
                            className="w-full"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {RaceCategories.map(race => (
                                    <Card
                                        key={race.id}
                                        className={`cursor-pointer transition-all ${selectedRace?.id === race.id ? 'border-blue-500 shadow-md' : ''}`}
                                    >
                                        <Radio value={race.id}>
                                            <div className="ml-2">
                                                <Title level={5} className="mb-1">{race.name}</Title>
                                                <Paragraph className="text-gray-600">
                                                    Registration Fee: ₹{race.price}
                                                </Paragraph>
                                            </div>
                                        </Radio>
                                    </Card>
                                ))}
                            </div>
                        </Radio.Group>
                    </Form.Item>

                    <Alert
                        message="Note"
                        description="Your race kit will be available for collection before the event. Details will be sent to your email."
                        type="info"
                        showIcon
                    />
                </div>
            ),
        },
        {
            title: 'Payment',
            icon: <CreditCardOutlined />,
            content: (
                <div className="space-y-6">
                    <Card className="bg-gray-50">
                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span>Registration Fee</span>
                                <span>₹{selectedRace?.price || 0}</span>
                            </div>
                            <div className="flex justify-between font-medium border-t pt-4">
                                <span>Total Amount</span>
                                <span>₹{selectedRace?.price || 0}</span>
                            </div>
                        </div>
                    </Card>

                    <Alert
                        message="Secure Payment"
                        description="You will be redirected to our secure payment gateway to complete your registration."
                        type="info"
                        showIcon
                    />
                </div>
            ),
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4">
                <Card className="max-w-3xl mx-auto">
                    <Title level={2} className="text-center mb-8">
                        RRR Event Registration
                    </Title>

                    <Steps current={currentStep} className="mb-8">
                        {steps.map(item => (
                            <Step key={item.title} title={item.title} icon={item.icon} />
                        ))}
                    </Steps>

                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                        className="max-w-2xl mx-auto"
                    >
                        {steps[currentStep].content}

                        <div className="flex justify-between mt-8">
                            {currentStep > 0 && (
                                <Button size="large" onClick={prev}>
                                    Previous
                                </Button>
                            )}
                            {currentStep < steps.length - 1 && (
                                <Button size="large" type="primary" onClick={next}>
                                    Next
                                </Button>
                            )}
                            {currentStep === steps.length - 1 && (
                                <Button size="large" type="primary" htmlType="submit">
                                    Complete Registration
                                </Button>
                            )}
                        </div>
                    </Form>
                </Card>
            </div>
        </div>
    );
};

export default RegistrationPage;

