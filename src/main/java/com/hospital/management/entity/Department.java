package com.hospital.management.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "departments")
public class Department {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String code; // G, C, O, P, N, E, D, ENT

    @Column(nullable = false, unique = true)
    private String name;

    private String iconClass;
    private String roomBlock;
    private Integer averageWaitMinutes = 15;

    public Department() {}

    public Department(String code, String name, String iconClass, String roomBlock, Integer averageWaitMinutes) {
        this.code = code;
        this.name = name;
        this.iconClass = iconClass;
        this.roomBlock = roomBlock;
        this.averageWaitMinutes = averageWaitMinutes;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getIconClass() { return iconClass; }
    public void setIconClass(String iconClass) { this.iconClass = iconClass; }

    public String getRoomBlock() { return roomBlock; }
    public void setRoomBlock(String roomBlock) { this.roomBlock = roomBlock; }

    public Integer getAverageWaitMinutes() { return averageWaitMinutes; }
    public void setAverageWaitMinutes(Integer averageWaitMinutes) { this.averageWaitMinutes = averageWaitMinutes; }
}
