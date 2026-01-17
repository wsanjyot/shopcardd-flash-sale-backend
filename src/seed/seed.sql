INSERT INTO merchants (id, name, email) VALUES
('123e4567-e89b-12d3-a456-426614174000', 'Super Sandwich Bros', 'contact@sandwiches.com'),
('merchant-gadget-zone-001', 'Gadget Zone', 'sales@gadgetzone.com');

INSERT INTO deals (id, merchant_id, title, total_vouchers, valid_until, lat, long) VALUES
('deal-001', '123e4567-e89b-12d3-a456-426614174000', 'Flat 50% off on Grilled Sandwiches', 100, '2025-12-31T23:59:59Z', 19.0760, 72.8777),
('deal-002', 'merchant-gadget-zone-001', '90% off iPhone 15 (Flash Sale)', 5, '2025-12-31T23:59:59Z', 19.0760, 72.8777),
('deal-003', '123e4567-e89b-12d3-a456-426614174000', 'Free Iced Tea (Expired)', 50, '2023-01-01T00:00:00Z', 19.0760, 72.8777),
('deal-004', 'merchant-gadget-zone-001', 'Delhi Branch Grand Opening', 10, '2025-12-31T23:59:59Z', 28.7041, 77.1025);
