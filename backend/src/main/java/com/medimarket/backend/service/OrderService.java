package com.medimarket.backend.service;

import com.medimarket.backend.entity.MedicalEquipment;
import com.medimarket.backend.entity.Order;
import com.medimarket.backend.repository.MedicalEquipmentRepository;
import com.medimarket.backend.repository.OrderRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final MedicalEquipmentRepository equipmentRepository;

    public OrderService(OrderRepository orderRepository, MedicalEquipmentRepository equipmentRepository) {
        this.orderRepository = orderRepository;
        this.equipmentRepository = equipmentRepository;
    }

    public Order createOrder(Order order) {
        MedicalEquipment equipment = equipmentRepository.findById(order.getEquipmentId())
                .orElseThrow(() -> new RuntimeException("Equipment not found"));

        if (equipment.getStockQuantity() < order.getOrderQuantity()) {
            throw new RuntimeException("Not enough stock available");
        }

        int updatedStock = equipment.getStockQuantity() - order.getOrderQuantity();
        equipment.setStockQuantity(updatedStock);
        equipmentRepository.save(equipment);

        double total = equipment.getPrice() * order.getOrderQuantity();
        order.setTotalAmount(total);
        order.setOrderStatus("CONFIRMED");

        return orderRepository.save(order);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
}