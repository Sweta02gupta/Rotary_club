import { ArrowRightOutlined } from '@ant-design/icons';
import { Button, Card, Typography } from 'antd';
import { Link } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] bg-blue-600 p-1" >
        <div className="absolute inset-0 bg-black opacity-50" />
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div className="max-w-2xl text-white">
            <Title level={1} className="text-4xl sm:text-5xl font-bold !text-secondary mb-6">
              Welcome to Rotary Club Goa
            </Title>
            <Paragraph className="text-lg sm:text-xl text-gray-100 mb-8">
              Join us in our mission to promote fitness and community well-being through various sporting events and activities.
            </Paragraph>
            <div className="space-x-4">
              <Button type="primary" size="large" className="h-12 px-8">
                <Link to="/registration">Register for RRR</Link>
              </Button>
              <Button size="large" ghost className="h-12 px-8">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-16 sm:py-20 p-1">
        <div className="container mx-auto px-4">
          <Title level={2} className="text-center mb-12">
            Featured Events
          </Title>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card
              hoverable
              className="h-full"
              cover={<div className="h-48 bg-gray-200" />}
            >
              <Title level={4}>RRR Running Event</Title>
              <Paragraph className="mb-4">
                Join us for our signature running event with multiple categories.
              </Paragraph>
              <Link to="/registration" className="text-blue-600 flex items-center">
                Register Now <ArrowRightOutlined className="ml-2" />
              </Link>
            </Card>
            {/* Add more event cards as needed */}
          </div>
        </div>
      </section>



    </div>
  );
};

export default Home;