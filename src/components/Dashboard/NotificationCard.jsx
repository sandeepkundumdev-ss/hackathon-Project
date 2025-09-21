import React from "react";
import { List, Card, Typography, Badge, Empty } from "antd";
import { BellOutlined } from "@ant-design/icons";
import { useNotification } from "../../contexts/NotificationContext";
import { formatDate, truncateText } from "../../utils/helpers";

const { Text } = Typography;

const NotificationsCard = ({ notifications }) => {
  const { markAsRead } = useNotification();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      markAsRead(notification._id);
    }
    // TODO: Navigate to candidate notes and highlight the message
  };

  return (
    <Card
      title={
        <div className="flex items-center">
          <BellOutlined className="mr-2" />
          Notifications
          {unreadCount > 0 && <Badge count={unreadCount} className="ml-2" />}
        </div>
      }
      className="shadow-md h-96 overflow-y-auto"
    >
      {notifications.length === 0 ? (
        <Empty description="No notifications" />
      ) : (
        <List
          dataSource={notifications}
          renderItem={(item) => (
            <List.Item
              className={`cursor-pointer hover:bg-gray-50 p-3 rounded ${
                !item.read ? "bg-blue-50" : ""
              }`}
              onClick={() => handleNotificationClick(item)}
            >
              <List.Item.Meta
                title={
                  <Text strong={!item.read}>
                    You were mentioned by {item.sender}
                  </Text>
                }
                description={
                  <div>
                    <div className="font-medium">
                      Candidate: {item.candidateName}
                    </div>
                    <div className="text-sm mt-1">
                      {truncateText(item.message, 60)}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {formatDate(item.timestamp)}
                    </div>
                  </div>
                }
              />
            </List.Item>
          )}
        />
      )}
    </Card>
  );
};

export default NotificationsCard;
