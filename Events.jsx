import React, { useState } from 'react';
import { 
  Typography, 
  Card, 
  Button, 
  Tag, 
  Modal, 
  Tabs,
  Empty,
  Calendar,
  Badge
} from 'antd';
import { 
  CalendarOutlined, 
  EnvironmentOutlined,
  ClockCircleOutlined,
  TeamOutlined
} from '@ant-design/icons';
import { Link } from 'react-router-dom';

const { Title, Paragraph } = Typography;
const { TabPane } = Tabs;

const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const events = {
    upcoming: [
      {
        id: 1,
        title: 'RRR Running Event 2024',
        date: '2024-12-15',
        time: '6:00 AM',
        location: 'Miramar Beach, Panjim',
        description: 'Our signature annual running event featuring multiple categories including 2KM, 5KM, 10KM, and Half Marathon.',
        image: '/api/placeholder/400/250',
        categories: ['2KM', '5KM', '10KM', '21KM'],
        registrationOpen: true
      },
      {
        id: 2,
        title: 'Fitness Workshop',
        date: '2024-11-20',
        time: '8:00 AM',
        location: 'Rotary Club Training Center',
        description: 'A comprehensive workshop on fitness techniques and nutrition by expert trainers.',
        image: '/api/placeholder/400/250',
        categories: ['Workshop', 'Training'],
        registrationOpen: true
      }
    ],
    past: [
      {
        id: 3,
        title: 'Summer Running Camp',
        date: '2024-05-15',
        location: 'Dona Paula, Goa',
        description: 'A month-long running camp for beginners and intermediate runners.',
        image: '/api/placeholder/400/250',
        categories: ['Training', 'Camp'],
        registrationOpen: false
      }
    ]
  };

  const getListData = (value) => {
    const listData = [];
    events.upcoming.concat(events.past).forEach(event => {
      if (event.date === value.format('YYYY-MM-DD')) {
        listData.push({
          type: 'success',
          content: event.title
        });
      }
    });
    return listData;
  };

  const dateCellRender = (value) => {
    const listData = getListData(value);
    return (
      <ul className="list-none p-0">
        {listData.map((item, index) => (
          <li key={index}>
            <Badge status={item.type} text={item.content} />
          </li>
        ))}
      </ul>
    );
  };

  const EventCard = ({ event }) => (
    <Card
      hoverable
      className="h-full"
      cover={
        <img
          alt={event.title}
          src={event.image}
          className="h-48 object-cover"
        />
      }
    >
      <div className="space-y-4">
        <Title level={4}>{event.title}</Title>
        
        <div className="space-y-2">
          <div className="flex items-center text-gray-600">
            <CalendarOutlined className="mr-2" />
            {event.date}
          </div>
          {event.time && (
            <div className="flex items-center text-gray-600">
              <ClockCircleOutlined className="mr-2" />
              {event.time}
            </div>
          )}
          <div className="flex items-center text-gray-600">
            <EnvironmentOutlined className="mr-2" />
            {event.location}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {event.categories.map((category, index) => (
            <Tag key={index} color="blue">{category}</Tag>
          ))}
        </div>

        <div className="space-y-4">
          <Button 
            type="link" 
            className="p-0"
            onClick={() => {
              setSelectedEvent(event);
              setModalVisible(true);
            }}
          >
            View Details
          </Button>
          
          {event.registrationOpen && (
            <Button type="primary" block>
              <Link to="/registration">Register Now</Link>
            </Button>
          )}
        </div>
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-1">
      {/* Hero Section */}
      <section className="bg-secondary py-20 font-poppins">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <Title level={1} className="text-white mb-6">
              Our Events
            </Title>
            <Paragraph className="text-lg text-gray-100">
              Join us for exciting running events and fitness activities throughout the year
            </Paragraph>
          </div>
        </div>
      </section>

      {/* Events Calendar */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="mb-12">
            <Title level={3} className="mb-6">Event Calendar</Title>
            <Calendar 
              dateCellRender={dateCellRender} 
              fullscreen={false} // Set the calendar to small view
            />
          </Card>
        </div>
      </section>

      {/* Events Listing */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <Tabs defaultActiveKey="upcoming" size="large" centered>
            <TabPane 
              tab={
                <span>
                  <CalendarOutlined className="mr-2" />
                  Upcoming Events
                </span>
              } 
              key="upcoming"
            >
              {events.upcoming.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {events.upcoming.map(event => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <Empty 
                  description="No upcoming events at the moment"
                  className="py-12"
                />
              )}
            </TabPane>
            
            <TabPane 
              tab={
                <span>
                  <TeamOutlined className="mr-2" />
                  Past Events
                </span>
              } 
              key="past"
            >
              {events.past.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {events.past.map(event => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <Empty 
                  description="No past events to show"
                  className="py-12"
                />
              )}
            </TabPane>
          </Tabs>
        </div>
      </section>

      {/* Event Details Modal */}
      <Modal
        title={selectedEvent?.title}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setModalVisible(false)}>
            Close
          </Button>,
          selectedEvent?.registrationOpen && (
            <Button key="register" type="primary">
              <Link to="/registration">Register Now</Link>
            </Button>
          )
        ]}
        width={800}
      >
        {selectedEvent && (
          <div className="space-y-6">
            <img
              src={selectedEvent.image}
              alt={selectedEvent.title}
              className="w-full h-64 object-cover rounded"
            />
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center text-gray-600">
                  <CalendarOutlined className="mr-2" />
                  {selectedEvent.date}
                </div>
                {selectedEvent.time && (
                  <div className="flex items-center text-gray-600">
                    <ClockCircleOutlined className="mr-2" />
                    {selectedEvent.time}
                  </div>
                )}
                <div className="flex items-center text-gray-600">
                  <EnvironmentOutlined className="mr-2" />
                  {selectedEvent.location}
                </div>
              </div>

              <Paragraph>{selectedEvent.description}</Paragraph>

              <div>
                <Title level={5}>Categories:</Title>
                <div className="flex flex-wrap gap-2">
                  {selectedEvent.categories.map((category, index) => (
                    <Tag key={index} color="blue">{category}</Tag>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Events;
