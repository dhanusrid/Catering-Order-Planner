package com.cateringplanner.service.impl;

import com.cateringplanner.dto.EventRequest;
import com.cateringplanner.dto.EventResponse;
import com.cateringplanner.entity.CateringOrder;
import com.cateringplanner.entity.Event;
import com.cateringplanner.exception.DuplicateResourceException;
import com.cateringplanner.exception.ResourceNotFoundException;
import com.cateringplanner.repository.CateringOrderRepository;
import com.cateringplanner.repository.EventRepository;
import com.cateringplanner.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;
    private final CateringOrderRepository orderRepository;

    @Override
    @Transactional
    public EventResponse createEvent(EventRequest request) {
        CateringOrder order = null;
        if (request.getOrderId() != null) {
            if (eventRepository.existsByOrderId(request.getOrderId())) {
                throw new DuplicateResourceException("An event is already linked to order ID: " + request.getOrderId());
            }
            order = orderRepository.findById(request.getOrderId())
                    .orElseThrow(() -> new ResourceNotFoundException("CateringOrder", "id", request.getOrderId()));
        }

        Event event = Event.builder()
                .eventName(request.getEventName().trim())
                .eventType(request.getEventType().trim())
                .eventDate(request.getEventDate())
                .eventLocation(request.getEventLocation().trim())
                .guestCount(request.getGuestCount())
                .order(order)
                .description(request.getDescription())
                .build();

        return toResponse(eventRepository.save(event));
    }

    @Override
    @Transactional(readOnly = true)
    public List<EventResponse> getAllEvents(LocalDate date) {
        List<Event> events = (date != null)
                ? eventRepository.findByEventDateOrderByIdAsc(date)
                : eventRepository.findAll();
        return events.stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<EventResponse> getUpcomingEvents() {
        return eventRepository.findByEventDateGreaterThanEqualOrderByEventDateAsc(LocalDate.now())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public EventResponse getEventById(Long id) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event", "id", id));
        return toResponse(event);
    }

    @Override
    @Transactional
    public EventResponse updateEvent(Long id, EventRequest request) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event", "id", id));

        CateringOrder order = null;
        if (request.getOrderId() != null) {
            if (eventRepository.existsByOrderIdAndIdNot(request.getOrderId(), id)) {
                throw new DuplicateResourceException("Another event is already linked to order ID: " + request.getOrderId());
            }
            order = orderRepository.findById(request.getOrderId())
                    .orElseThrow(() -> new ResourceNotFoundException("CateringOrder", "id", request.getOrderId()));
        }

        event.setEventName(request.getEventName().trim());
        event.setEventType(request.getEventType().trim());
        event.setEventDate(request.getEventDate());
        event.setEventLocation(request.getEventLocation().trim());
        event.setGuestCount(request.getGuestCount());
        event.setOrder(order);
        event.setDescription(request.getDescription());

        return toResponse(eventRepository.save(event));
    }

    @Override
    @Transactional
    public void deleteEvent(Long id) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event", "id", id));
        eventRepository.delete(event);
    }

    private EventResponse toResponse(Event event) {
        return EventResponse.builder()
                .id(event.getId())
                .eventName(event.getEventName())
                .eventType(event.getEventType())
                .eventDate(event.getEventDate())
                .eventLocation(event.getEventLocation())
                .guestCount(event.getGuestCount())
                .orderId(event.getOrder() != null ? event.getOrder().getId() : null)
                .orderNumber(event.getOrder() != null ? event.getOrder().getOrderNumber() : null)
                .description(event.getDescription())
                .createdAt(event.getCreatedAt())
                .build();
    }
}
