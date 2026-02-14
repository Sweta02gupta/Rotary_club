import React from 'react';
import { Typography, Card, Timeline, Image } from 'antd';
import {
    TrophyOutlined,
    TeamOutlined,
    HeartOutlined,
    EnvironmentOutlined
} from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const About = () => {
    const values = [
        {
            icon: <TrophyOutlined className="text-2xl text-primary" />,
            title: 'Excellence',
            description: 'We strive for excellence in everything we do, from organizing events to supporting our community.'
        },
        {
            icon: <TeamOutlined className="text-2xl text-primary" />,
            title: 'Community',
            description: 'Building strong connections and fostering a sense of belonging among our members.'
        },
        {
            icon: <HeartOutlined className="text-2xl text-primary" />,
            title: 'Health & Wellness',
            description: 'Promoting healthy lifestyles and well-being through sports and fitness activities.'
        },
        {
            icon: <EnvironmentOutlined className="text-2xl text-primary" />,
            title: 'Local Impact',
            description: 'Making a positive difference in our local Goan community through various initiatives.'
        }
    ];

    const milestones = [
        {
            year: '2018',
            title: 'Club Foundation',
            description: 'XXX Club Goa was established with a vision to promote fitness.'
        },
        {
            year: '2019',
            title: 'First RRR Event',
            description: 'Successfully organized our first running event with 500+ participants.'
        },
        {
            year: '2020',
            title: 'Community Outreach',
            description: 'Launched various community health programs and initiatives.'
        },
        {
            year: '2021',
            title: 'Expansion',
            description: 'Grew to over 1000 members and expanded our event calendar.'
        },
        {
            year: '2022',
            title: 'Infrastructure Development',
            description: 'Established dedicated training facilities and resources.'
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-1">
            {/* Hero Section */}
            <section className="bg-secondary py-20 font-poppins">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center text-white">
                        <Title level={1} className="text-white mb-6">
                            About XXX Club Goa
                        </Title>
                        <Paragraph className="text-lg text-gray-100">
                            Building a healthier and more active community through sports and fitness
                        </Paragraph>
                    </div>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto">
                        <Title level={2} className="text-center mb-8">
                            Our Story
                        </Title>
                        <Card className="mb-12">
                            <Paragraph className="text-lg">
                                Founded in 2018, XXX Club Goa has grown from a small group of running enthusiasts
                                to one of Goa's premier fitness communities. Our mission is to promote health,
                                wellness, and community spirit through various sporting events and activities.
                            </Paragraph>
                            <Paragraph className="text-lg">
                                We believe in the power of sports to transform lives and build stronger communities.
                                Through our signature RRR event and other initiatives, we've helped thousands of
                                people achieve their fitness goals and create lasting friendships.
                            </Paragraph>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Our Values Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <Title level={2} className="text-center mb-12">
                        Our Values
                    </Title>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <Card key={index} className="text-center h-full">
                                <div className="space-y-4">
                                    {value.icon}
                                    <Title level={4}>{value.title}</Title>
                                    <Paragraph>{value.description}</Paragraph>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Milestones Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <Title level={2} className="text-center mb-12">
                        Our Journey
                    </Title>
                    <div className="max-w-2xl mx-auto">
                        <Timeline mode="alternate">
                            {milestones.map((milestone, index) => (
                                <Timeline.Item key={index}>
                                    <Card>
                                        <Title level={4}>{milestone.year}</Title>
                                        <Title level={5}>{milestone.title}</Title>
                                        <Paragraph>{milestone.description}</Paragraph>
                                    </Card>
                                </Timeline.Item>
                            ))}
                        </Timeline>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;