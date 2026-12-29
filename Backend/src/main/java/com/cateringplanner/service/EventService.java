package com.cateringplanner.service;

import com.cateringplanner.dto.EventRequest;
import com.cateringplanner.dto.EventResponse;

import java.time.LocalDate;
import java.util.List;

public interface EventService {
    EventResponse createEvent(EventRequest request);
    List<EventResponse> getAllEvents(LocalDate date);
    List<EventResponse> getUpcomingEvents();
    EventResponse getEventById(Long id);
    EventResponse updateEvent(Long id, EventRequest request);
    void deleteEvent(Long id);
}
