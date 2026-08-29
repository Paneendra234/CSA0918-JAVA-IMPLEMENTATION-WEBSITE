package com.hospital.management.service;

import com.hospital.management.entity.Notification;
import com.hospital.management.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    public List<Notification> getRecentNotifications() {
        return notificationRepository.findTop10ByOrderByTimestampDesc();
    }

    public long getUnreadCount() {
        return notificationRepository.countByUnreadTrue();
    }

    public void createNotification(String title, String message, String type) {
        Notification notification = new Notification(title, message, type);
        notificationRepository.save(notification);
    }

    public void markAllRead() {
        List<Notification> list = notificationRepository.findAll();
        list.forEach(n -> n.setUnread(false));
        notificationRepository.saveAll(list);
    }
}
